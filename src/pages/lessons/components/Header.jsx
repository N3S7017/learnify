import React from 'react';

function Header({
  onHome
}) {
  return <header className="learnify-header">
    <div className="learnify-brand">
                Learnify
            </div>
    <nav className="learnify-nav">
      <button className="learning-active" onClick={onHome}>
                    Learning
                </button>
      <span>Practice</span>
      <span>Review</span>
      <span>Quizzes</span>
      <span>My Progress</span>
    </nav>
  </header>;
}
export default Header;
