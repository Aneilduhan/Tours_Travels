
const layout = ({children} : {children : React.ReactNode}) => {
  return (
    <div>
        <h1 className="text-2xl text-center text- font-extrabold bold p-4">List of All Destinations</h1>
        {children}
    </div>
  )
}

export default layout