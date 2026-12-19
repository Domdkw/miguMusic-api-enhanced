import { h5fetch } from '../utils/h5fetch';

export const getRankIndex = async () => {
    return await h5fetch('https://app.u.nf.migu.cn/bmw/rank/rank-index/v2.0');
};
