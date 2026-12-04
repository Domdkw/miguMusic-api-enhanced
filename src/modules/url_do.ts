import { _fetch } from "../utils/h5fetch";

/**
 * 获取 sub/listenSong.do 重定向URL
 * @param contentId 音乐ID
 * @param toneFlag 音色
 * @param resourceType 资源类型
 * @returns 重定向URL
 */
export const getListenDoUrl = async (contentId: string, toneFlag: string|undefined = 'PQ', resourceType: string = '2'): Promise<string> => {
    return await _fetch(
        'https://app.pd.nf.migu.cn/MIGUM2.0/v1.0/content/sub/listenSong.do'
        ,{
            method: 'HEAD',
            maxRedirects: 0,
            params: {
                "toneFlag": toneFlag,
                "copyrightId": "0",
                "contentId": contentId,
                "resourceType": resourceType,
                "channel": "0"
            }
        }
    ).catch(err => err.response).then(res => res?.headers?.location?.split('?')[0] ?? '');
};
