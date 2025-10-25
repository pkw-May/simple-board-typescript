import React, { useContext } from 'react';
import { CommentsContext } from '../../ContextAPI/CommentsContext';
import useCallHandler from '../../hooks/useCallHandler';
import { Icon, AvatarIcon } from '../../components';

export interface CommentInfo {
  postId?: number;
  id?: number;
  colorCode?: string;
  name: string;
  content: string;
}

const CommentBox: React.FC<CommentInfo> = ({
  id,
  name,
  colorCode,
  content,
}) => {
  const { fetchData } = useCallHandler();
  const { deleteComment: deleteCommentApi } = useContext(CommentsContext);
  const deleteComment = async () => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      const response = await fetchData(() => deleteCommentApi(id));
      const { isLoading, data, error } = response;
      if (!isLoading && data) {
        window.alert('댓글이 삭제되었습니다.');
      } else if (error) {
        window.alert(error);
      }
    }
  };

  return (
    <article className="w-full flex gap-5 p-4 rounded-basic bg-bgBlack">
      <div className="flex items-center justify-center">
        <AvatarIcon name={name} colorCode={colorCode} size="30px" />
      </div>
      <div className="w-full flex-col">
        <div className="w-full flex items-center justify-between pb-[5px] mb-2.5">
          <h5 className="text-lightGray text-left">{name}</h5>
          <Icon
            icon="trash"
            iconStyle={{ size: '14', color: 'red', disable: false }}
            onClickHandler={deleteComment}
          />
        </div>
        <div className="w-full mt-[5px]">
          <div className="font-light text-base text-lightGray text-left overflow-scroll">
            {content}
          </div>
        </div>
      </div>
    </article>
  );
};

export default CommentBox;
