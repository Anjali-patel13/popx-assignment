import Context from "./Context";
const Common = (props) => {
    let state={
        name: "teks acadamy",
        course: "react",
        location: "dsnr",
    };
  return (
    <>
    <Context.Provider value={state}>
        {props.children}  {/**imp step */}
    </Context.Provider>
    </>
  );
};
export default Common;