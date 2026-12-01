import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "https://to-dos-api.softclub.tj/api/to-dos";
const IMG = "https://to-dos-api.softclub.tj/images/";

function Home() {
  const [users, setUsers] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [editId, setEditId] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  async function getData() {
    try {
      const { data } = await axios.get(API);
      setUsers(data.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function saveUser(e: React.FormEvent) {
    e.preventDefault();

    if (editId === null && !image) {
      alert("Расм интихоб кунед");
      return;
    }

    try {
      if (editId === null) {
        const formData = new FormData();
        formData.append("Name", name);
        formData.append("Description", name);
        formData.append("Images", image as File);
        await axios.post(API, formData);
      } else {
        await axios.put(API, {
          id: editId,
          name: name,
          description: name,
        });
      }

      setName("");
      setImage(null);
      setEditId(null);
      await getData();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("SERVER ERROR:", JSON.stringify(error.response?.data));
      } else {
        console.log(error);
      }
    }
  }

  async function delUser(id: number) {
    try {
      await axios.delete(`${API}?id=${id}`);
      await getData();
    } catch (error) {
      console.log(error);
    }
  }

  function editUser(elem: any) {
    setName(elem.name);
    setEditId(elem.id);
    setImage(null);
  }

  function logout() {
    localStorage.removeItem("token");
    window.location.href = "/login";
  }

  function cancelEdit() {
    setName("");
    setImage(null);
    setEditId(null);
  }

  const filteredUsers = users.filter((elem) =>
    elem.name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="page">
      <h1>My Todo List</h1>

      <button onClick={logout}>Logout</button>

      <form onSubmit={saveUser}>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        {editId === null && (
          <input
            type="file"
            accept="image/*"
            required
            onChange={(e) => setImage(e.target.files?.[0] || null)}
          />
        )}

        <button type="submit">{editId === null ? "Add" : "Save"}</button>

        {editId !== null && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="div">
        {filteredUsers.map((elem) => (
          <div className="box" key={elem.id}>
            {elem.images?.map((img: any) => (
              <img
                className="img"
                key={img.id}
                src={IMG + img.imageName}
                alt={elem.name}
              />
            ))}

            <h2>{elem.name}</h2>

            <button onClick={() => editUser(elem)}>Edit</button>
            <button onClick={() => delUser(elem.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;