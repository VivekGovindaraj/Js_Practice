import { Inbox } from "lucide-react";

const EmptyState = ({
title = "Nothing here yet",
  description = "There is no data available right now.",
  actionLabel,
  onAction,
}) => {
  return (
    <div className="empty-state">
        <div className="empty-state-icon">
            <Inbox size={28}/>
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
        {actionLabel  && onAction  && (
            <button type="button" onClick={onAction}>
                {actionLabel}
            </button>
        )}
    </div>
  )
}

export default EmptyState