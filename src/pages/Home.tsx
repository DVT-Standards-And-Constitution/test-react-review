function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="card bg-base-100 shadow-xl p-8 max-w-md text-center">
        <h1 className="text-3xl font-bold">Welcome to Test React Review</h1>
        <p className="py-4 text-base-content/70">
          A React project bootstrapped with Vite, styled with Tailwind CSS and
          DaisyUI.
        </p>
        <div className="card-actions justify-center">
          <button className="btn btn-primary">Get Started</button>
        </div>
      </div>
    </div>
  );
}

export default Home;
