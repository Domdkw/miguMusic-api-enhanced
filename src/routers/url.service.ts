import type { Hono } from 'hono';
import { getUrlV1 } from '../modules/url_v1';
import { getUrlV2 } from '../modules/url_v2';
import { getUrlH5V24 } from '../modules/url_h5v2.4';
import { getDLUrlV1 } from '../modules/url_dl_v1';
import { getListenDoUrl } from '../modules/url_do';

import { saveUrlToDB, getUrlFromDB } from '../middleware/urlSaver';
import { env } from 'hono/adapter';


export default function (app: Hono) {
    app.get('/url/dlv1', async (c) => {
        return c.json({ success: true, ...(await getDLUrlV1(
            c.req.query('songId') || '',
            c.req.query('toneFlag') || 'PQ',
        )) });
    });

    app.get('/url/do', async (c) => {
        const url = await getListenDoUrl(
            c.req.query('contentId') || '',
            c.req.query('toneFlag') || 'PQ',
            c.req.query('resourceType') || '2',
            c.req.query('copyrightId') ?? '0',
            c.req.query('requestResType') || '2'
        )
        if(c.req.query('302') !== undefined)
            return c.redirect(url, 302);
        return c.json({ success: true, data: { url }});
    });

    app.get('/url/v1', async (c) => {
        const contentId = c.req.query('contentId') || '';
        const songId = c.req.query('songId') || '';
        const copyrightId = c.req.query('copyrightId') || '';
        let resourceType = c.req.query('resourceType') || '2';
        const resourceName = c.req.query('resourceName') || 'song';
        if(resourceName !== '')
            resourceType = resourceName === 'rbt' ? '0' : '2';
        const toneFlag = c.req.query('toneFlag') || 'PQ';
        const data = await getUrlV1({ contentId, songId, copyrightId, toneFlag, resourceType });
        if(c.req.query('302') !== undefined)
            return c.redirect(data?.data?.url || '', 302);
        return c.json({ success: true, ...data });
    });

    app.get('/url/v2', async (c) => {
        const contentId = c.req.query('contentId') || '';
        const copyrightId = c.req.query('copyrightId') || '';
        const toneFlag = c.req.query('toneFlag') || 'PQ';
        const pacmtoken = c.req.query('pacmtoken') || '';
        const data = await getUrlV2(contentId, copyrightId, toneFlag, pacmtoken);
        if(c.req.query('302') !== undefined)
            return c.redirect(data?.data?.url || '', 302);
        return c.json({ success: true, ...data });
    });

    app.get('/url/h5v2.4', async (c) => {
        const contentId = c.req.query('contentId') || '';
        const songId = c.req.query('songId') || '';
        const copyrightId = c.req.query('copyrightId') || '';
        const toneFlag = c.req.query('toneFlag') || 'PQ';
        const data = await getUrlH5V24({ contentId, songId, copyrightId, toneFlag });

        // 是否自动存储 URL 到数据库
        const AUTO_STORE_URL = env<{ AUTO_STORE_URL: string }>(c).AUTO_STORE_URL === 'true';
        if (AUTO_STORE_URL) {
            const url = data?.data?.url || '';
            if (url !== '') {
                await saveUrlToDB(contentId, url);
            }
        }
        // ===END===

        if(c.req.query('302') !== undefined)
            return c.redirect(data?.data?.url || '', 302);
        return c.json({ success: true, ...data });
    });

    app.get('/url/db', async (c) => {

        // 是否使用数据库
        const USE_DATABASE = env<{ USE_DATABASE: string }>(c).USE_DATABASE === 'true';
        if (!USE_DATABASE) {
            return c.json({ success: false, error: '数据库未启用' }, 400);
        }
        // ===END===

        const contentId = c.req.query('contentId') || '';

        if (!contentId) {
            return c.json({ success: false, error: 'contentId 参数不能为空' }, 400);
        }

        const { success, url } = await getUrlFromDB(contentId);

        // 统一返回结构: { success: boolean, data?: { url: string }, error?: string }
        if (!success) {
            const data = await getUrlV1(contentId, '', 'PQ', '2');
            if(c.req.query('302') !== undefined)
                return c.redirect(data?.data?.url || '', 302);
            return c.json({ success: true, ...data, hit: false });
        }
        if(c.req.query('302') !== undefined)
            return c.redirect(url || '', 302);
        return c.json({ success: true, data: { url }, hit: true });
    });
}
