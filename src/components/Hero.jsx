import Dheeraj_cutout from "../assets/Dheeraj_cutout.png"
import { HERO_CONTENT } from "../constants"

const Hero = () => {
  return (
    <section className="border-b border-neutral-800 lg:mb-35 py-12">
      <div className="flex flex-wrap items-center gap-y-8">
        {/* Left Side: Text */}
        <div className="w-full lg:w-1/2 px-6 lg:px-12">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <h1 className="mb-6 text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight">
              SAI DHEERAJ KRISHNA
            </h1>
            <span className="bg-gradient-to-r from-pink-300 via-slate-500 to-purple-500 bg-clip-text text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-transparent">
              Frontend Developer
            </span>
            <p className="mt-8 max-w-full text-base sm:text-lg font-light leading-relaxed tracking-tight">
              {HERO_CONTENT}
            </p>
          </div>
        </div>

        {/* Right Side: Image */}
        <div className="w-full lg:w-1/2">
          <div className="flex justify-center">
            <img
              className="max-w-lg w-full h-auto rounded-3xl rounded-br-3xl border-4 border-transparent bg-gradient-to-r from-pink-300 via-slate-300 to-purple-400"
              src={Dheeraj_cutout}
              alt="Sai Dheeraj Krishna cutout"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
