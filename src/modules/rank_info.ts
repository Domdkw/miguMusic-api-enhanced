import { h5fetch } from '../utils/h5fetch';

export const getRankInfo = async (rankId: string, page: number = 1) => {
    return await h5fetch(`c_b/rank/rank-info/v1.0?pageNo=${page}&rankId=${rankId}`);
};
