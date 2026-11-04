import {
  ApiError,
  MAX_STATE_BYTES,
  getSupabaseConfig,
  readJsonBody,
  sendApiError,
  sendJson,
  supabaseRequest
} from './supabase.mjs';
import { accessFor, readRecord, writeRecord, stateForAccess, mergeEmployeeState } from './access.mjs';
import { resetLegacyServiceCatalog } from './service-catalog.mjs';

export default async function handler(request, response) {
  const method = String(request.method || 'GET').toUpperCase();
  if (!['GET', 'PUT'].includes(method)) {
    if (typeof response.setHeader === 'function') response.setHeader('Allow', 'GET, PUT');
    return sendJson(response, 405, {
      code: 'METHOD_NOT_ALLOWED',
      message: 'Método não permitido para os dados da Cellf.'
    });
  }

  try {
    const access = await accessFor(request);
    const config = getSupabaseConfig();

    if (method === 'GET') {
      let record = await readRecord();
      if (record?.state && resetLegacyServiceCatalog(record.state) !== record.state) {
        const state = resetLegacyServiceCatalog(record.state);
        try {
          const updatedAt = await writeRecord(config.stateId, state, record);
          record = { state, updated_at: updatedAt };
        } catch (error) {
          if (error?.code !== 'STATE_CONFLICT') throw error;
          record = await readRecord();
          if (resetLegacyServiceCatalog(record?.state) !== record?.state) throw error;
        }
      }
      return sendJson(response, 200, {
        state: stateForAccess(record?.state || null, access),
        access,
        updatedAt: record?.updated_at || null,
        source: 'supabase'
      });
    }

    const body = await readJsonBody(request, { maxBytes: MAX_STATE_BYTES });
    if (!body.state || typeof body.state !== 'object' || Array.isArray(body.state)) {
      throw new ApiError(400, 'INVALID_STATE', 'Envie os dados da aplicação como um objeto válido.');
    }
    if (body.state.serviceCatalogVersion !== 'models-v1') {
      throw new ApiError(409, 'CATALOG_REFRESH_REQUIRED', 'Recarregue o catálogo de serviços antes de salvar.');
    }

    const updatedAt = new Date().toISOString();
    const existing = !access.admin || body.updatedAt ? await readRecord() : null;
    if (existing?.state && resetLegacyServiceCatalog(existing.state) !== existing.state) {
      const migrated = resetLegacyServiceCatalog(existing.state);
      await writeRecord(config.stateId, migrated, existing);
      throw new ApiError(409, 'STATE_CONFLICT', 'O catálogo foi reorganizado. Recarregue os dados antes de salvar.');
    }
    if (!access.admin || body.updatedAt) {
      const previous = existing;
      if (!access.admin && !body.updatedAt) throw new ApiError(409, 'VERSION_REQUIRED', 'Recarregue os dados antes de salvar.');
      if (body.updatedAt && body.updatedAt !== previous?.updated_at) throw new ApiError(409, 'STATE_CONFLICT', 'Outro dispositivo atualizou os dados. Recarregue antes de salvar.');
      const next = access.admin ? body.state : mergeEmployeeState(previous?.state || {}, body.state, access);
      const savedAt = await writeRecord(config.stateId, next, previous);
      return sendJson(response, 200, { state: stateForAccess(next, access), access, updatedAt: savedAt, source: 'supabase' });
    }
    const records = await supabaseRequest('/rest/v1/cellf_app_state?on_conflict=id', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
      body: { id: config.stateId, state: body.state, updated_at: updatedAt }
    });
    const record = Array.isArray(records) ? records[0] : records;

    return sendJson(response, 200, {
      state: record?.state || body.state,
      updatedAt: record?.updated_at || updatedAt,
      source: 'supabase'
    });
  } catch (error) {
    return sendApiError(response, error);
  }
}
