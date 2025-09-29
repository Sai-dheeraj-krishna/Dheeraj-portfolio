import aboutImg from "../assets/about.jpg"
import { ABOUT_TEXT } from "../constants"

const About = () => {
  return (
    <div className="border-b border-neutral-800 pb-12">
      <h1 className="my-10  text-center text-4xl">About Me</h1>
      <div className="flex flex-wrap">
        <div className="w-full">
          <div className="flex justify-center items-center">
            <p className="my-2 w-full px-6 text-justify">{ABOUT_TEXT}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
