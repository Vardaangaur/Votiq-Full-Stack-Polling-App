import React from "react";
import moment from "moment";
import CharAvatar from "../cards/CharAvatar.jsx";

const UserProfileInfo = ({
  imgUrl,
  fullName,
  username,
  createdAt,
}) => {
  return (
    <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition">

      {/* Avatar */}
      {imgUrl ? (
        <img
          src={imgUrl}
          alt={fullName}
          className="w-11 h-11 rounded-full object-cover border border-slate-200 shadow-sm"
        />
      ) : (
        <CharAvatar
          fullName={fullName}
          width="w-11"
          height="h-11"
          style="text-sm"
        />
      )}

      {/* Info */}
      <div className="leading-tight">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="text-sm font-semibold text-slate-800">
            {fullName}
          </p>

          {createdAt && (
            <span className="text-xs text-slate-500">
              • {moment(createdAt).fromNow()}
            </span>
          )}
        </div>

        <p className="text-xs font-medium text-[var(--color-primary)]">
          @{username}
        </p>
      </div>
    </div>
  );
};

export default UserProfileInfo;