import { h5fetch } from '../utils/h5fetch';
import type { ApiResponse } from '../types/api';

/**
 * 新歌速递
 * @param raw 是否返回原始数据
 * @returns 新歌速递列表/原始数据actionUrl
 */
export const getNewSongList = async (raw = false): Promise<ApiResponse<any>> => {
    const res = await h5fetch(`https://app.c.nf.migu.cn/MIGUM2.0/v1.0/template/get-new-music-list-header`);
    if (raw) {
        return res;
    }
    res.data.columnList = res.data.contentItemList[0].itemList.map(
        (item: any) => ({
            ...Object.fromEntries(
                item.actionUrl
                    .split("?")[1]
                    .split("&")
                    .map((param: string) => param.split("=")),
            ),
            title: item.title,
        }),
    );
    return res;
};
