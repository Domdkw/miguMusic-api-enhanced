import { _fetch } from "../utils/h5fetch";
import { changeQuality } from "../utils/quality";

/**
 * 获取 sub/listenSong.do 重定向URL
 * @param contentId 音乐ID
 * @param toneFlag 音色
 * @param resourceType 资源类型
 * @param copyrightId 版权ID，未知时填0
 * @param requestResType 请求资源类型
 * @returns 重定向URL
 */
export const getListenDoUrl = async (contentId: string, toneFlag: string = 'PQ', resourceType: string = '2', copyrightId: string = '0', requestResType?: string): Promise<string> => {
    const resType = requestResType ?? resourceType;
    return await _fetch(
        'https://app.pd.nf.migu.cn/MIGUM2.0/v1.0/content/sub/listenSong.do'
        ,{
            method: 'HEAD',
            maxRedirects: 0,
            params: {
                "toneFlag": toneFlag,
                "copyrightId": copyrightId,
                "contentId": contentId,
                "resourceType": resType,
                "channel": "0146921"
            }
        }
    ).catch(err => err.response)
    .then(res => res?.headers?.location ?? '')
    .then(url => {
        if(!requestResType) return url;
        if(resourceType === requestResType) return url;
        if(resType === '0') return changeQuality(url, toneFlag, false, 'CRBT');
        if(resType === '1') return changeQuality(url, toneFlag, false, 'RING');
        return url;
    });
};
