export default function BackgroundEffects() {
  return (
    <>
      <div
        className="
          fixed top-[-10%] right-[-5%]
          w-[400px] h-[400px]
          rounded-full
          bg-primary/5
          blur-[100px]
          animate-pulse
        "
      />

      <div
        className="
          fixed bottom-[-10%] left-[-5%]
          w-[500px] h-[500px]
          rounded-full
          bg-secondary-container/20
          blur-[120px]
        "
      />
    </>
  );
}
