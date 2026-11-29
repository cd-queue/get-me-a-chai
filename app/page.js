import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="min-h-[44vh] text-white flex flex-col justify-center items-center gap-4">
        <div className="text-3xl font-bold flex justify-center items-center">
          <span>Buy me A Chai</span>
          <img className="invertImg w-20" src="tea.gif" alt="" />
        </div>
        <p>
          A crowdfunding plateform for creators to fund their projects.
        </p>
        <p>A place where your fans can buy you a chai. Unleash the power of your fans and get your projects funded.</p>
        <div className="flex gap-2">
          <button
            type="button"
            className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-xl text-sm px-4 py-2.5 text-center leading-5"
          >
            Start Here
          </button>
          <button
            type="button"
            className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-xl text-sm px-4 py-2.5 text-center leading-5"
          >
            Read More
          </button>
        </div>
      </div>

      <div className="bg-white w-full h-1 opacity-10"></div>

      <div className="text-white container mx-auto py-32 pt-14">
        <h1 className="font-bold text-3xl text-center mb-14">
          Your Fans can buy you a Chai
        </h1>
        <div className="flex gap-5 justify-around">
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img
              className="bg-slate-400 p-2 rounded-full"
              width={88}
              src="man.gif"
              alt=""
            />
            <p className="font-bold">Fans want to help</p>
            <p className="text-center">Your fans are available to help you</p>
          </div>
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img
              className="bg-slate-400 p-2 rounded-full"
              width={88}
              src="coin.gif"
              alt=""
            />
            <p className="font-bold">Fans want to help</p>
            <p className="text-center">Your fans are available to help you</p>
          </div>
          <div className="item space-y-3 flex flex-col justify-center items-center">
            <img
              className="bg-slate-400 p-2 rounded-full"
              width={88}
              src="group.gif"
              alt=""
            />
            <p className="font-bold">Fans want to help</p>
            <p className="text-center">Your fans are available to help you</p>
          </div>
        </div>
      </div>

      <div className="bg-white w-full h-1 opacity-10"></div>

      <div className="text-white container mx-auto py-32 pt-14">
        <h1 className="font-bold text-3xl text-center mb-14">
            Learn more about us
        </h1>
        <div className="flex justify-center items-center">
          <iframe width="400" height="250" src="https://www.youtube.com/embed/43gAsHqvkDo?si=aTi-ALtI5Jza2Uz2" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
      </div>
    </>
  );
}
