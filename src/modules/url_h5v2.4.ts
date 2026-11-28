import { h5fetch } from '../utils/h5fetch';
import { decryptData } from '../utils/decryptH5Res';

type contentIdCase = {
    contentId: string;
    songId?: string;
    copyrightId?: string;
    toneFlag?: string;
}

type songIdCase = {
    contentId?: string;
    songId: string;
    copyrightId?: string;
    toneFlag?: string;
}

type UrlResult = { code: string, info: string, data: Record<string, any> } | null;

// 新写法：对象传参，contentId 和 songId 可一起使用
export function getUrlH5V24(params: contentIdCase): Promise<UrlResult>;
export function getUrlH5V24(params: songIdCase): Promise<UrlResult>;
// 旧写法：位置传参，保持兼容
export function getUrlH5V24(contentId: string, copyrightId?: string, toneFlag?: string): Promise<UrlResult>;

export async function getUrlH5V24(
    contentIdOrParams: string | contentIdCase | songIdCase,
    copyrightId: string = '',
    toneFlag: string = 'PQ'
) {
    const headers = {
        "birth": "h5page",
        "channel": "014X031",
        "Referer": "https://y.migu.cn/",
        "location-data": "30.6698676660,104.1229614820",
        "location-info": "",
    }

    const isString = typeof contentIdOrParams === 'string';
    const contentId = isString ? contentIdOrParams : (contentIdOrParams.contentId ?? '');
    const songId = isString ? '' : (contentIdOrParams.songId ?? '');
    const resolvedCopyrightId = isString ? copyrightId : (contentIdOrParams.copyrightId ?? '');
    const resolvedToneFlag = isString ? toneFlag : (contentIdOrParams.toneFlag ?? 'PQ');

    const buf = await h5fetch(
        "https://c.musicapp.migu.cn/strategy/listen-url/h5/v2.4",
        {
            params: {
                ...(contentId ? { contentId } : {}),
                ...(songId ? { songId } : {}),
                copyrightId: resolvedCopyrightId,
                resourceType: '2',
                netType: '01',
                toneFlag: resolvedToneFlag,
                scene: '',
                lowerQualityContentId: contentId
            },
            headers: headers,
            responseType: 'arraybuffer'
        }
    );

    return decryptData(buf);
};
