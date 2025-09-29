export default function NavbarBottom(props) {
  return (
    <>
      <footer>
        <nav>
          <content>
            <div>
              <h4 data-color="gold">Bottom Navbar Content</h4>
            </div>
          </content>
        </nav>
      </footer>
      <style jsx>{`
        footer {
          display: flex;
          flex-direction: column;
          z-index: 2;
          width: 100%;
          height: var(--navHeight);
          background: var(--front-gradient);
          box-shadow: -1px -1px 7px rgb(14, 14, 14);
        }

        h4 {
          color: attr(data-color type(<color>), green);
        }

        nav {
          backdrop-filter: blur(5px);
        }

        content {
          margin: 0;
          display: flex;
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
