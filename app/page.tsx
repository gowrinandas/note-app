import Image from "next/image";
import Link from "next/link";


export default function Home() {
  return (
    
    <div>
      <div className="flex  justify-center items-center min-h-screen md:mx-40 p-5">
        <div className="md:grid grid-cols-2 items-center">
          <div>
            <h1 className="text-4xl text-blue-500 font-bold">Notes</h1>
            <h2 className="text-2xl text-blue-400 ">Capture Your Ideas Anytime, Anywhere</h2>
              <p className="text-justify"> Organize notes, tasks, and thoughts effortlessly with our smart and secure note-taking app. Whether you're managing daily tasks, meeting notes, study materials, or creative ideas, our note app helps you stay organized and productive.
                </p>
                <div className="my-5">
                  <Link href={'/Login'} className="bg-blue-700 px-3 py-2 rounded text-white">Lets Start</Link>
                </div>
          </div>
          <div className="relative w-full h-100">
            <Image className="object-cover" fill src={"/images (16).jpg"} alt="landing image" sizes="(min-width: 768px) 50vw, 100vw" loading="eager"/>
          </div>
        </div>
      </div>
    </div>
  );
}
