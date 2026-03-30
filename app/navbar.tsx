import Link from "next/link";
export default function Navbar() {
  return (
    <div className="bg-gray-800 ">
      <ul className="flex space-x-4 flex justify-evenly border-b-2  bg-gray-800">
        <li className="font-bold text-3xl  text-black">
          <h1>Gung Pandu</h1>
        </li>
        <div className="flex space-x-4">
          <li>
            <a href="home">Home</a>
          </li>
          <li>
            <a href="aboutme">Aboutme</a>
          </li>
          <li>
            <a href="contac">Contact</a>
          </li>
        </div>
      </ul>
    </div>
  );
}
