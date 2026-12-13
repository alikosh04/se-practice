# StockCheck
A read-only fictional inventory availability check. No dependencies other than a browser and Python for the local server.
From the `sis-06` directory:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory code
```

Open http://127.0.0.1:8000 in a browser. Enter requested quantity and available stock, then click Check availability. Empty stock simulates missing data by leaving the input blank; no external service is involved.
