import { ckfetch } from '../utils/h5fetch';

/**
 * 删除评论
 * @param pacmtoken 用户token
 * @param commentId 评论id
 * @returns 删除结果，包含新pacmtoken
 */
export const deleteComment = async (pacmtoken: string, commentId: string) => {
    const { data, cookies } = await ckfetch(`u_21_u/delComment.do`
        ,{
            method: 'GET',
            params: {resourceId: commentId, hasAudited: "false"},
            cookie: { pacmtoken },
            headers: {
                "channel": "0146891",
                'Content-Type': 'application/json'
            }
        }
    );
    return { data, newPacmToken: cookies.pacmtoken || '' };
};
