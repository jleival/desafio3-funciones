function negro(e) {
        e.target.style.backgroundColor = "black";
      }
      ["azul", "rojo", "verde", "amarillo"].forEach((id) =>
        document.getElementById(id).addEventListener("click", negro),
      );
      let color = "";
      const key = document.getElementById("key");
      document.addEventListener("keydown", (e) => {
        if (e.key === "a") {
          color = "pink";
          key.style.backgroundColor = color;
        } else if (e.key === "s") {
          color = "orange";
          key.style.backgroundColor = color;
        } else if (e.key === "d") {
          color = "skyblue";
          key.style.backgroundColor = color;
        } else if (e.key === "q") {
          crear("purple");
        } else if (e.key === "w") {
          crear("gray");
        } else if (e.key === "e") {
          crear("brown");
        }
      });
      function crear(c) {
        const d = document.createElement("div");
        d.style.cssText = "width:200px;height:200px;background:" + c + ";";
        document.body.appendChild(d);
      }