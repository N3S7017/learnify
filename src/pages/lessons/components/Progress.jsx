import React from 'react';

function Progress({
  completed,
  total,
  arabic = false
}) {
  return <>
    <p>{arabic ? `أكملت ${completed} من ${total} درساً` : `${completed} / ${total} lessons completed`}</p>
    <div className="track">
      <div className="fill" style={{
        width: completed * 100 / total + '%'
      }} />
    </div>
  </>;
}
export default Progress;
