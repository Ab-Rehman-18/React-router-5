function Help() {
  return (
    <div className="content-box">
      <h2>Need Help?</h2>

      <p>
        This page is created to help users find useful learning resources.
        If you are a beginner, the links below will help you improve your skills.
      </p>

      <ul className="help-list">
        <li>
          <a href="https://react.dev" target="_blank">
            React Official Documentation
          </a>
        </li>
        <li>
          <a href="https://developer.mozilla.org" target="_blank">
            MDN Web Docs (HTML, CSS, JavaScript)
          </a>
        </li>
        <li>
          <a href="https://www.w3schools.com" target="_blank">
            W3Schools Tutorials
          </a>
        </li>
        <li>
          <a href="https://stackoverflow.com" target="_blank">
            Stack Overflow (Ask Questions)
          </a>
        </li>
      </ul>

      <p className="note">
        👉 Tip: Practice daily and read official documentation for better understanding.
      </p>
    </div>
  );
}

export default Help;
