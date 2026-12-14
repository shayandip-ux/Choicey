import { useCallback, useEffect, useRef, useState } from "react";
import PageLoader from "./components/page-loader/page-loader.jsx";
import ScrollProgress from "./components/scroll-progress/scroll-progress.jsx";
import HomePage from "./pages/home/HomePage.jsx";
import QuizPage from "./pages/quiz/QuizPage.jsx";

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const isQuizPage = currentPath === "/quiz";
  const isHomePage = currentPath === "/";
  const [isLoading, setIsLoading] = useState(isHomePage);
  const [isLoaderVisible, setIsLoaderVisible] = useState(isHomePage);
  const [loadProgress, setLoadProgress] = useState(0);
  const previousBodyOverflow = useRef("");

  const handleLoaderComplete = useCallback(() => {
    document.body.style.overflow = previousBodyOverflow.current;
    setIsLoading(false);
  }, []);
  const handleProgressComplete = useCallback(() => {
    setIsLoaderVisible(false);
  }, []);

  useEffect(() => {
    if (!isHomePage) return;

    const originalBodyOverflow = document.body.style.overflow;
    previousBodyOverflow.current = originalBodyOverflow;
    let hasFinishedLoading = false;
    document.body.style.overflow = "hidden";

    const images = Array.from(document.images).filter(
      (image) => image.loading !== "lazy" && Boolean(image.currentSrc || image.src),
    );
    const tracksFonts = Boolean(document.fonts);
    const totalTasks = images.length + 1 + Number(tracksFonts);
    const settledTasks = new Set();
    const removeListeners = [];
    let completedTasks = 0;

    const finishLoading = () => {
      if (hasFinishedLoading) return;
      hasFinishedLoading = true;
      setLoadProgress(100);
    };

    const settleTask = (taskId) => {
      if (settledTasks.has(taskId)) return;
      settledTasks.add(taskId);
      completedTasks += 1;
      setLoadProgress(Math.floor((completedTasks / totalTasks) * 100));

      if (completedTasks === totalTasks) finishLoading();
    };

    images.forEach((image, index) => {
      const taskId = `image-${index}`;
      const settleImage = () => settleTask(taskId);

      if (image.complete) {
        settleImage();
        return;
      }

      image.addEventListener("load", settleImage, { once: true });
      image.addEventListener("error", settleImage, { once: true });
      removeListeners.push(() => {
        image.removeEventListener("load", settleImage);
        image.removeEventListener("error", settleImage);
      });
    });

    const settleWindowLoad = () => settleTask("window-load");
    if (document.readyState === "complete") {
      settleWindowLoad();
    } else {
      window.addEventListener("load", settleWindowLoad, { once: true });
      removeListeners.push(() => window.removeEventListener("load", settleWindowLoad));
    }

    if (tracksFonts) {
      let isMounted = true;
      document.fonts.ready.then(
        () => {
          if (isMounted) settleTask("fonts");
        },
        () => {
          if (isMounted) settleTask("fonts");
        },
      );
      removeListeners.push(() => {
        isMounted = false;
      });
    }

    return () => {
      removeListeners.forEach((removeListener) => removeListener());
      document.body.style.overflow = originalBodyOverflow;
    };
  }, [isHomePage]);

  return (
    <>
      {isHomePage && (
        <PageLoader
          isVisible={isLoaderVisible}
          progress={loadProgress}
          onProgressComplete={handleProgressComplete}
          onComplete={handleLoaderComplete}
        />
      )}
      <div className={`app-content ${isLoading ? "app-content--loading" : isHomePage ? "app-content--ready" : ""}`}>
        {isQuizPage ? <QuizPage isLoading={isLoading} /> : <HomePage isLoading={isLoading} />}
      </div>
      {!isQuizPage && <ScrollProgress />}
    </>
  );
}

export default App;
