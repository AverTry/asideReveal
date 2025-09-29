import { createSignal, createEffect, onCleanup, onMount } from "solid-js";
import NavbarTop from "./Components/NavbarTop";
import SlidebarLeft from "./Components/SlidebarLeft";
import SlidebarRight from "./Components/SlidebarRight";
import NavbarBottom from "./Components/NavbarBottom";
import Container from "./Components/Container";
import "./App.css";

const [winScroll, setWinScroll] = createSignal(false);
const [aib, setAib] = createSignal();
const [trigger, setTrigger] = createSignal("");

function App() {
  const [rect, setRect] = createSignal({
    height: window.innerHeight,
    width: window.innerWidth,
  });

  const handler = (event) => {
    setRect({ height: window.innerHeight, width: window.innerWidth });
  };

  onMount(() => {
    window.addEventListener("resize", handler);
    setWinScroll(true);
  });

  onCleanup(() => {
    window.removeEventListener("resize", handler);
  });
  createEffect(async () => {
    const chapterHeight = rect().height;
    setAib(chapterHeight);
  });
  return (
    <div
      style={{
        "margin-top": 0,
      }}
      class="main-wrapper"
    >
      <SlidebarLeft trigger={trigger} />
      <SlidebarRight trigger={trigger} />
      <main class={`Main-Content ${trigger()}`}>
        <NavbarTop setTrigger={setTrigger} />
        <div class="scroller" classList={{ scroll_Win: winScroll() }}>
          <Container trigger={trigger} setTrigger={setTrigger} rect={rect} />
        </div>
        <NavbarBottom />
      </main>
      <style jsx>{`
        .scroller {
          height: calc(${aib() + "px"} - (var(--navHeight) * 2));
        }
      `}</style>
    </div>
  );
}

export default App;
