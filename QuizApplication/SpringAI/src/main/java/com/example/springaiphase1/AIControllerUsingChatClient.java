package com.example.springaiphase1;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.ollama.OllamaChatModel;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AIControllerUsingChatClient {

     private ChatClient chatClient;

    public AIControllerUsingChatClient(OllamaChatModel chatModel) {
        this.chatClient = ChatClient.create(chatModel);
    }

    @GetMapping("/chatClientApi/{prompt}")
    public String getResponse(@PathVariable String prompt){

        String response = chatClient
                .prompt(prompt)
                .call()
                .content();

        return response;
    }
}
