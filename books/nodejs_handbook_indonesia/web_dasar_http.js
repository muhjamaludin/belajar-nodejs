import http from "http";

const server = http.createServer(function (req, res) {
  console.log(req.url);

  if (req.url == "/") {
    res.write("Selamat datang di halaman homepage");
    res.end();
  } else if (req.url == "/kostumer") {
    res.write("Selamat datang di halaman kostumer");
    res.end();
  } else if (req.url == "/admin") {
    res.write("Selamat datang di halaman admin");
    res.end();
  } else {
    res.write("Halaman tidak ditemukan");
    res.end();
  }

  // mencetak request header
  console.log(req.headers);
  // menset response header
  //   res.setHeader("AppId", "123456");
  //   kirim response
  //   res.write("Selamat anda berhasil menggunakan nodejs http module");
  console.log(res._header);
  //   res.end();
});

server.listen(8086, function () {
  console.log("Server berjalan di port 8086");
});
