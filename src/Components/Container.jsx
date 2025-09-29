import { createSignal } from "solid-js";

export default function Container(props) {
  const [startingX, setStartingX] = createSignal();
  const [startingY, setStartingY] = createSignal();
  const [startingTime, setStartingTime] = createSignal();

  function handleTouchStart(e) {
    setStartingX(e.touches[0].clientX);
    setStartingY(e.touches[0].clientY);
    setStartingTime(new Date());
    // console.log("Touch Start");
  }

  function handleTouchEnd(e) {
    //* Setup Trigger Hit Areas eg.(x: 40 = 40px of screen width)
    const triggerHitArea = {
      x: 150,
      y: 200,
      width: props.rect().width,
      height: props.rect().height,
    };
    var dx = e.changedTouches[0].clientX - startingX();
    var dy = Math.abs(e.changedTouches[0].clientY - startingY());
    var dTime = new Date() - startingTime();

    //* Close SideBars on Touch Edge
    props.trigger() !== "" && props.setTrigger("");

    for (let i = 0; i < e.changedTouches.length; i++) {
      const touch = e.changedTouches[i];
      const touchX = touch.clientX;

      //* Triggers Set on Touch Edges Only
      if (touchX <= triggerHitArea.x) {
        console.log("LEFT", startingX());
        //* Open SideBars from Touch Edges Only
        if (dx >= 20 && dy <= 100 && dTime <= 300) {
          props.setTrigger((prev) =>
            prev === "LeftTrigger" ? "" : "LeftTrigger"
          );
        }
      }
      if (touchX >= triggerHitArea.width - triggerHitArea.x) {
        console.log("RIGHT", startingX());
        if (dx <= -30 && dy <= 100 && dTime <= 300) {
          props.setTrigger((prev) =>
            prev === "RightTrigger" ? "" : "RightTrigger"
          );
        }
      }
    }
  }

  return (
    <>
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
      >
        <container class="container">
          <h1>Main Dragerble Container</h1>
        </container>
      </div>
      <style jsx>{`
        .container {
          margin: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          justify-self: center;
          text-align: left;
          width: var(--contentContainer);
          padding-top: calc(var(--navHeight) + 0rem);
          padding-bottom: calc(var(--navHeight) + 8rem);
        }
      `}</style>
    </>
  );
}
