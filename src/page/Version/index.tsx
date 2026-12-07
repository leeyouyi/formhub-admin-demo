import { APP_VERSION } from "config";

const Version = () => {
  return (
    <div className="container-fluid">
      <h1 className="text-center mt-5">version: {APP_VERSION}</h1>
    </div>
  );
};

export default Version;
