export default function SlidebarLeft(props) {
  return (
    <>
      <aside class={`Sidebar-Left  ${props.trigger()}`}>
        <nav>
          <content style={"width: var(--navWidthSB);"}>
            <div>
              <h4>Left Content Goes Here.</h4>
            </div>
          </content>
        </nav>
      </aside>
    </>
  );
}
