export default function Player({ ...props }) {
    return (
      <>
        <div className="absolute right-0 top-0 left-0 bottom-0 -z-10">
          <video
            className="object-cover w-full h-screen"
            autoPlay
            muted
            loop
            playsInline
          >
              <source src="output.mp4" type="video/mp4" />
          </video>
        </div>        
      </>
    );
  }
  