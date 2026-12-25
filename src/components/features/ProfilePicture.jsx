import Img from "../../assets/Pics/ProfilePic.jpeg";

const ProfilePicture = () => {
  return (
    <div className="relative w-full max-w-50 aspect-square sm:max-w-96">
      <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-indigo-400 to-pink-400 opacity-40 blur-2xl" />
      <div className="absolute -inset-3 rounded-full border-2 border-dashed border-purple-400/70 animate-[spin_24s_linear_infinite]" />
      <div className="relative w-full h-full rounded-full p-[6px] bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500">
        <div className="w-full h-full rounded-full bg-slate-50 p-[6px]">
          <img
            src={Img}
            alt="Profile"
            className="w-full h-full rounded-full object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
};

export default ProfilePicture;
