import { useEffect } from "react";
import { socket } from "./lib/socket";
import "./App.css";

function App() {
  useEffect(() => {
    socket.connect();

    socket.on("connect", () => {
      console.log(`connected to the server ${socket.id}`);
    });

    socket.on("disconnect", () => {
      console.log(`disconnected from the server`);
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.disconnect();
    };
  }, []);

  return (
    <>
      <div className="">
        <h1 className="">My Chat App</h1>
        <p className="">Connecting to the chat server...</p>
      </div>
    </>
  );
}

export default App;
