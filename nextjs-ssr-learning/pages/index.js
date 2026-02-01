export default function Home({ message }) {
  <p> this message is from the server side {message}</p>;
}

export async function getServerSideProps() {
  console.log("Server Side Rendering is running fine");
  return {
    props: {
      message: "Hello nabin from SSR and you are doing great",
    },
  };
}
