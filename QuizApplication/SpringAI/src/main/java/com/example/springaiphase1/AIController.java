package com.example.springaiphase1;

import org.springframework.ai.ollama.OllamaChatModel;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AIController {

    private OllamaChatModel chatModel;

    public AIController(OllamaChatModel chatModel){
        this.chatModel = chatModel;
    }

    @GetMapping("/chatModelApi/{prompt}")
    public String getResponse(@PathVariable String prompt){

        String response = chatModel.call(prompt);

       return response;
    }

    @GetMapping("/hello")
    public String hello(){
        return "Hello from Spring AI Phase 1";
    }

}



