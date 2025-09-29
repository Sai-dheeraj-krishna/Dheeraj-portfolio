
import { RiHtml5Line } from "react-icons/ri";
import { RiCss3Line } from "react-icons/ri";
import { SiJavascript } from "react-icons/si";
import { RiReactjsLine } from "react-icons/ri"
import { SiPython } from "react-icons/si";
import { SiBootstrap } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiMysql } from "react-icons/si";
import { SiMongodb } from "react-icons/si";

const Technologies = () => {
    return (
        <div className="border-b border-neutral-800 pb-24 ">
            <h1 className="my-20 text-center text-4xl">Technologies</h1>
            <div  className="flex flex-wrap items-center justify-center gap-4">
                <div className="rounded-2xl border-4 border-neutral-800 p-4 hover:border-orange-500">
                    <RiHtml5Line className="text-7xl text-orange-500" />
                </div>
                <div className="rounded-2xl border-4 border-neutral-800 p-4 hover:border-cyan-400">
                    <RiCss3Line className="text-7xl text-cyan-400" />
                </div>
                <div className="rounded-2xl border-4 border-neutral-800 p-4 hover:border-purple-500">
                    <SiBootstrap className="text-7xl text-purple-500" />
                </div>
                <div className="rounded-2xl border-4 border-neutral-800 p-4 hover:border-cyan-400">
                    <RiTailwindCssFill className="text-7xl text-cyan-400" />
                </div>
                <div className="rounded-2xl border-4 border-neutral-800 p-4 hover:border-yellow-400">
                    <SiJavascript className="text-7xl text-yellow-400" />
                </div>
                <div className="rounded-2xl border-4 border-neutral-800 p-4 hover:border-cyan-400">
                    <RiReactjsLine className="text-7xl text-cyan-400" />
                </div>
                <div className="rounded-2xl border-4 border-neutral-800 p-4 hover:border-yellow-400">
                    <SiPython className="text-7xl text-yellow-400" />
                </div>
                <div className="rounded-2xl border-4 border-neutral-800 p-4 hover:border-sky-500">
                    <SiMysql className="text-7xl text-sky-500" />
                </div>
                <div className="rounded-2xl border-4 border-neutral-800 p-4 hover:border-green-600">
                    <SiMongodb className="text-7xl text-green-600" />
                </div>
            </div>
        </div>
    )
}

export default Technologies
