package main

import (
	"crypto/hmac"
	"crypto/sha512"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io/ioutil"
	"net/http"
	"time"
)

func main() {
	// Replace API_KEY and API_SECRET with your Gemini API key and secret
	apiKey := "master-CExieMBzjCZ8Mt7xxqDd"
	apiSecret := "ztxvDzFKUL5FSHquCTSpGKfAZk8"

	// Set the request URL
	url := "https://api.sandbox.gemini.com/v1/accounts"

	// Set the request payload
	payload := map[string]interface{}{
		"request": "https://api.gemini.com/v1/accounts",
		"nonce":   fmt.Sprintf("%d", time.Now().UnixNano()),
	}

	// Sign the request
	payloadJson, _ := json.Marshal(payload)
	payloadB64 := base64.StdEncoding.EncodeToString(payloadJson)
	signature := hmac.New(sha512.New, []byte(apiSecret))
	signature.Write([]byte(payloadB64))
	signatureHex := fmt.Sprintf("%x", signature.Sum(nil))

	req, err := http.NewRequest("GET", url, nil)
	if err != nil {
		fmt.Println(err)
		return
	}

	// Set the request headers
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Content-Type", apiKey)
	req.Header.Set("Content-Type", payloadB64)
	req.Header.Set("Content-Type", signatureHex)
	// headers := map[string][]string{
	// 	"Content-Type":       {"application/json"},
	// 	"X-GEMINI-APIKEY":    {apiKey},
	// 	"X-GEMINI-PAYLOAD":   {payloadB64},
	// 	"X-GEMINI-SIGNATURE": {signatureHex},
	// }

	// Make the request
	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		fmt.Println(err)
		return
	}
	defer resp.Body.Close()

	// Read the response
	body, err := ioutil.ReadAll(resp.Body)
	if err != nil {
		fmt.Println(err)
		return
	}

	fmt.Println(string(body))
}
