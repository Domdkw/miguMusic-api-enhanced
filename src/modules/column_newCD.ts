import { h5fetch } from '../utils/h5fetch';

/**
 * 新碟上架
 * @returns 
 */
export const getNewCDList = async () => {
    return await h5fetch(`c_21/template/get-new-cd-list-header`);
};
