import { h5fetch } from '../utils/h5fetch';

type contentIdCase = {
    contentId: string;
    songId?: string;
    copyrightId?: string;
    resourceType?: string;
    toneFlag?: string;
}
type songIdCase = {
    contentId?: string;
    songId: string;
    copyrightId?: string;
    resourceType?: string;
    toneFlag?: string;
}

// 新写法：对象传参（contentId / songId 可单独或一起传）
export function getUrlV1(params: contentIdCase): Promise<Record<string, any>>;
export function getUrlV1(params: songIdCase): Promise<Record<string, any>>;
// 旧写法：位置传参，保持兼容
export function getUrlV1(contentId: string, copyrightId?: string, toneFlag?: string, resourceType?: string): Promise<Record<string, any>>;

export async function getUrlV1(
    contentIdOrParams: string | contentIdCase | songIdCase,
    copyrightId: string = '',
    toneFlag: string = 'PQ',
    resourceType: string = '2'
): Promise<Record<string, any>> {
    const params: Record<string, string> =
        typeof contentIdOrParams === 'string'
            ? { contentId: contentIdOrParams, copyrightId, resourceType, toneFlag }
            : {
                ...(contentIdOrParams.contentId ? { contentId: contentIdOrParams.contentId } : {}),
                ...(contentIdOrParams.songId ? { songId: contentIdOrParams.songId } : {}),
                copyrightId: contentIdOrParams.copyrightId ?? '',
                resourceType: contentIdOrParams.resourceType ?? '2',
                toneFlag: contentIdOrParams.toneFlag ?? 'PQ',
            };

    return await h5fetch(
        `https://app.c.vip.migu.cn/MIGUM3.0/strategy/pc/listen/v1.0`,
        {
            params,
            headers: {
                "Channel": "014X031"
            }
        }
    );
};
