package main

import (
	"fmt"
	"net/http"
	"os"
)

func main() {
	port := os.Getenv("PORT")

	serverName := map[string]string{
		"9001": "Server 1",
		"9002": "Server 2",
		"9003": "Server 3",
	}[port]

	if serverName == "" {
		serverName = "Unknown Server"
	}

	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintf(w, "Hello from %s\n", serverName)
	})

	fmt.Println("Running", serverName, "on port:", port)
	http.ListenAndServe(":"+port, nil)
}


// for running --  $env:PORT = "9003"; go run server.go
//                 $env:PORT = "9002"; go run server.go
//				   $env:PORT = "9001"; go run server.go
// then -- go run main.go
