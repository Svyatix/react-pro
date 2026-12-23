import { useRef } from "react";
import { FormButton } from "shared/ui/form-controls";

interface ClickData {
  firstClickTime: number | null;
  clickCount: number;
}

export function ClickTimer() {
  const clickData = useRef<ClickData>({ firstClickTime: null, clickCount: 0 });

  function handleClick() {
    const currentTime = Date.now();
    const clicks = clickData.current;
    clicks.clickCount += 1;

    if (clicks.firstClickTime === null) {
      clicks.firstClickTime = currentTime;
      return;
    }

    const elapsedMilliseconds = currentTime - clicks.firstClickTime;
    console.log(
      `С первого клика прошло ${elapsedMilliseconds} мс. Всего кликов: ${clicks.clickCount}.`,
    );
  }

  return <FormButton onClick={handleClick}>Засечь время</FormButton>;
}
