import React from 'react';
import './Tests.css';

function Tests() {
  return (
    <div className="tests-page">

      <nav className="tests-navbar">
        <h2>Learnify<span>.</span></h2>
        <a href="/">Home</a>
      </nav>

      <section className="tests-hero">
        <h1>Test Your Language Skills</h1>
        <p>
          Challenge yourself and discover your language level.
        </p>
      </section>

      <section className="tests-container">
        <h2>Choose Your Test</h2>

        <div className="tests-grid">

          <div className="test-card">
            <h3>English Test</h3>
            <p>Test your English language skills.</p>
            <span>15 Questions</span>
            <button>Start Test</button>
          </div>

          <div className="test-card">
            <h3>French Test</h3>
            <p>Improve and test your French.</p>
            <span>15 Questions</span>
            <button>Start Test</button>
          </div>

          <div className="test-card">
            <h3>Spanish Test</h3>
            <p>Discover your Spanish level.</p>
            <span>15 Questions</span>
            <button>Start Test</button>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Tests;