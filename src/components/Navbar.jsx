import { FaLinkedin } from "react-icons/fa";
import {FaGithub} from "react-icons/fa"
import { TbHexagonLetterSFilled } from "react-icons/tb";
import { TbCircleLetterDFilled } from "react-icons/tb";
import { TbHexagonLetterKFilled } from "react-icons/tb";


const Navbar = () => {
  return (
    <nav className="mb-20 flex items-center justify-between py-6">
        <div className="text-5xl	flex flex-shrink-0 items-center">
            <TbHexagonLetterSFilled />
            <TbCircleLetterDFilled />
            <TbHexagonLetterKFilled />
        </div>
        <div className="m-8 flex items-center justify-center gap-4 text-4xl">
            <FaGithub />
            <FaLinkedin />
        </div>
    </nav>
  )
}

export default Navbar
