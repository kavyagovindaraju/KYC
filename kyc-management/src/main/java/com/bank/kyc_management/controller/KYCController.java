package com.bank.kyc_management.controller;

import com.bank.kyc_management.model.KYC;
import com.bank.kyc_management.service.KYCService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/kyc")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class KYCController {

    private final KYCService service;

    @PostMapping
    public KYC add(@Valid @RequestBody KYC kyc){
        return service.save(kyc);
    }

    @GetMapping
    public List<KYC> list(){
        return service.getAll();
    }

    /*@PostMapping("/{id}/{status}")
    public KYC update(@PathVariable String id,@PathVariable String status){
        return service.updateStatus(id,status);
    }*/

    //new one
    @PutMapping("/{id}/status")
    public KYC updateStatus(
            @PathVariable String id,
            @RequestParam String status) {
        return service.updateStatus(id, status);
    }


    @DeleteMapping("/{id}")
    public void delete(@PathVariable String id){
        service.delete(id);
    }
}
