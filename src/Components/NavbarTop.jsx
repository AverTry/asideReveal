export default function NavbarTop(props) {
  return (
    <>
      <header>
        <nav>
          <content>
            <button
              onClick={() =>
                props.setTrigger((prev) =>
                  prev === "LeftTrigger" ? "" : "LeftTrigger"
                )
              }
              id="left"
            >
              <pre>{`<|`}</pre>
            </button>
            <div>
              <a>
                <h4>Top Navbar Content</h4>
              </a>
            </div>
            <button
              onClick={() =>
                props.setTrigger((prev) =>
                  prev === "RightTrigger" ? "" : "RightTrigger"
                )
              }
              id="right"
            >
              <pre>{`|>`}</pre>
            </button>
          </content>
        </nav>
      </header>
      <style jsx>{`
        button {
          position: fixed;
          top: 5px;
          z-index: 5;
          padding: 2px;
          margin: 0;
        }
        #left {
          left: 1rem;
        }
        #right {
          right: 1rem;
        }

        header {
          position: absolute;
          top: 0;
          display: flex;
          flex-direction: column;
          z-index: 4;
          width: 100%;
          height: var(--navHeight);
          background: var(--front-gradient);
          box-shadow: 1px 1px 7px rgb(14, 14, 14);
        }

        nav {
          backdrop-filter: blur(5px);
        }
        content {
          margin: 0;
          display: flex;
          overflow: hidden;
          justify-content: center;
          align-items: center;
          flex-direction: column;
          justify-self: center;
          height: var(--navHeight);
        }
      `}</style>
    </>
  );
}
