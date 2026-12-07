package com.example.springaiphase1;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.model.ChatResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AIControllerUsingBuilder {

    private ChatClient chatClient;

    public AIControllerUsingBuilder(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    @GetMapping("/chatClientApiUsingBuilder/{prompt}")
    public String getResponse(@PathVariable String prompt) {

        String response = chatClient
                .prompt(prompt)
                .call()
                .content();

        ChatResponse chatResponse = chatClient
                .prompt(prompt)
                .call()
                .chatResponse();

        return response;
//        return chatResponse.getResult().getOutput().getText();
    }

}
