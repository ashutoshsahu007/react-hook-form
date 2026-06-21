import "./App.css";
import { useForm } from "react-hook-form";

function YoutubeForm() {
  const form = useForm();

  const { register } = form;

  const field = register("username");

  console.log(field, "field");

  return (
    <div>
      <form>
        <label htmlFor="username">Username</label>
        <input
          type="text"
          id="username"
          {...register("username")}
          onChange={(e) => {
            console.log("typing", e.target.value);
          }}
        />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" {...register("email")} />

        <label htmlFor="channel">Channel</label>
        <input type="text" id="channel" {...register("channel")} />

        <button>Submit</button>
      </form>
    </div>
  );
}

export default YoutubeForm;
