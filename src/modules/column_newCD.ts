import { h5fetch } from '../utils/h5fetch';
import type { ApiResponse } from '../types/api';

/**
 * 新碟上架
 * @param raw 是否返回原始数据
 * @returns 新碟上架列表/原始数据actionUrl
 */
export const getNewCDList = async (raw = false): Promise<ApiResponse<any>> => {
    const res = await h5fetch('c_21/template/get-new-cd-list-header');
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
