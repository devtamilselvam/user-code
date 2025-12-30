import { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  InputGroup,
  HTMLSelect,
  Tag,
} from "@blueprintjs/core";
import "@blueprintjs/core/lib/css/blueprint.css";


const EMPTY_USER = {
  id: null,
  name: "",
  email: "",
  gender: "",
  address: "",
  city: "",
  state: "",
  role: "Viewer",
};

const ROLE_INTENT = {
  Admin: "danger",
  Contributor: "primary",
  Viewer: "success",
};


export default function App() {
  const [users, setUsers] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(EMPTY_USER);

 
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        const formattedUsers = data.slice(0, 8).map((u, index) => ({
          id: u.id,
          name: u.name,
          email: u.email,
          gender: index % 2 === 0 ? "Male" : "Female",
          address: u.address.street,
          city: u.address.city,
          state: "CA",
          role:
            index < 2
              ? "Admin"
              : index < 5
              ? "Contributor"
              : "Viewer",
        }));

        setUsers(formattedUsers);
      });
  }, []);


  const openAddUserDialog = () => {
    setSelectedUser(EMPTY_USER);
    setIsDialogOpen(true);
  };
          const openEditUserDialog = (user) => {
              setSelectedUser(user);
              setIsDialogOpen(true);
          };

          const closeDialog = () => {
              setIsDialogOpen(false);
              setSelectedUser(EMPTY_USER);
          };

  const saveUser = () => {
    if (selectedUser.id) {
      setUsers((prev) =>
        prev.map((u) => (u.id === selectedUser.id ? selectedUser : u))
      );
    } else {
      setUsers((prev) => [
        ...prev,
        { ...selectedUser, id: Date.now() },
      ]);
    }

    closeDialog();
  };

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const updateField = (field, value) => {
    setSelectedUser((prev) => ({ ...prev, [field]: value }));
  };


  return (
    <div style={styles.page}>
      {/* Top Bar */}
      <div style={styles.topBar}>
        <InputGroup placeholder="Search..." />
        <HTMLSelect>
          <option>All Companies</option>
        </HTMLSelect>
        <Button intent="success" onClick={openAddUserDialog}>
          Add User
        </Button>
      </div>

      {/* User Table */}
      <table className="bp4-html-table bp4-interactive" style={styles.table}>
        <thead>
          <tr style={styles.tableHeader}>
            <th>Name</th>
            <th>Email</th>
            <th>Gender</th>
            <th>Address</th>
            <th>City</th>
            <th>State</th>
            <th>Permissions</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.gender}</td>
              <td>{user.address}</td>
              <td>{user.city}</td>
              <td>{user.state}</td>
              <td>
                <Tag intent={ROLE_INTENT[user.role]}>
                  {user.role}
                </Tag>
              </td>
              <td>
                <Button
                  small
                  style={styles.editBtn}
                  onClick={() => openEditUserDialog(user)}
                >
                  Edit
                </Button>
                <Button
                  small
                  style={styles.deleteBtn}
                  onClick={() => deleteUser(user.id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

 
      <Dialog
        isOpen={isDialogOpen}
        onClose={closeDialog}
        title={selectedUser.id ? "Edit User" : "Add User"}
        style={styles.dialog}
      >
        <div className="bp4-dialog-body" style={styles.dialogBody}>
          <InputGroup
            placeholder="Full Name"
            value={selectedUser.name}
            onChange={(e) => updateField("name", e.target.value)}
          />
          <InputGroup
            placeholder="Email"
            value={selectedUser.email}
            onChange={(e) => updateField("email", e.target.value)}
          />
          <HTMLSelect
            value={selectedUser.gender}
            onChange={(e) => updateField("gender", e.target.value)}
          >
            <option value="">Gender</option>
            <option>Male</option>
            <option>Female</option>
          </HTMLSelect>
          <InputGroup
            placeholder="Address"
            value={selectedUser.address}
            onChange={(e) => updateField("address", e.target.value)}
          />
          <div style={styles.row}>
            <InputGroup
              placeholder="City"
              value={selectedUser.city}
              onChange={(e) => updateField("city", e.target.value)}
            />
            <InputGroup
              placeholder="State"
              value={selectedUser.state}
              onChange={(e) => updateField("state", e.target.value)}
            />
          </div>
          <HTMLSelect
            value={selectedUser.role}
            onChange={(e) => updateField("role", e.target.value)}
          >
            <option>Admin</option>
            <option>Contributor</option>
            <option>Viewer</option>
          </HTMLSelect>
        </div>

        <div className="bp4-dialog-footer" style={styles.dialogFooter}>
          <Button style={styles.cancelBtn} onClick={closeDialog}>
            Cancel
          </Button>
          <Button style={styles.saveBtn} onClick={saveUser}>
            {selectedUser.id ? "Update User" : "Save User"}
          </Button>
        </div>
      </Dialog>
    </div>
  );
}


const styles = {
  page: {
    padding: 30,
    minHeight: "100vh",
    background: "#1f2933",
    color: "#fff",
  },
  topBar: {
    display: "flex",
    gap: 10,
    marginBottom: 15,
  },
  table: {
    width: "100%",
    background: "#374151",
    color: "#fff",
  },
  tableHeader: {
    background: "#111827",
  },
  dialog: {
    width: 520,
    backgroundColor: "#111827",
    color: "#e5e7eb",
    borderRadius: 10,
  },
  dialogBody: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  dialogFooter: {
    display: "flex",
    justifyContent: "flex-end",
    gap: 10,
  },
  row: {
    display: "flex",
    gap: 10,
  },
  editBtn: {
    background: "#6b7280",
    color: "#fff",
    marginRight: 6,
  },
  deleteBtn: {
    background: "#ef4444",
    color: "#fff",
  },
  cancelBtn: {
    background: "#374151",
    color: "#fff",
  },
  saveBtn: {
    background: "#22c55e",
    color: "#022c22",
  },
};
