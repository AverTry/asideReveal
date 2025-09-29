export default function SlidebarRight(props) {
  return (
    <>
      <aside class={`Sidebar-Right ${props.trigger()}`}>
        <nav>
          <content style={"width: var(--navWidthSB);"}>
            <div>
              <h4>Right Content Goes Here.</h4>
            </div>
          </content>
        </nav>
      </aside>
    </>
  );
}
