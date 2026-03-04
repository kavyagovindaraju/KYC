package com.bank.kyc_management.service;


import com.bank.kyc_management.model.KYC;
import com.bank.kyc_management.repository.KYCRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class KYCServiceImpl implements KYCService {

    private final KYCRepository repo;
    private static final Logger log = LoggerFactory.getLogger(KYCServiceImpl.class);

    @Override
    public KYC save(KYC kyc) {
        log.info("KYC submitted for customer: {}", kyc.getCustomerName());
        kyc.setStatus("PENDING");
        return repo.save(kyc);
    }

    @Override
    public List<KYC> getAll() {
        List<KYC> newOne=repo.findAll();
        String star="******";
        String stars="********";
        for(KYC kyc:newOne)
        {
            kyc.setPan(star+kyc.getPan().substring(6));
            kyc.setAadhaar(stars+kyc.getAadhaar().substring(8));

        }
        return newOne;
    }

    /*@Override
    public KYC updateStatus(String id, String status) {
        KYC kyc = repo.findById(id).orElseThrow();
        kyc.setStatus(status);
        log.info("KYC status updated for {} to {}", kyc.getCustomerName(), status);
        return repo.save(kyc);
    }*/

    //new one
    @Override
    public KYC updateStatus(String id, String status) {
        KYC kyc = repo.findById(id).orElse(null);
        if (kyc == null) {
            log.error("KYC not found with id: {}", id);
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "KYC not found");
        }
        kyc.setStatus(status);
        log.info("KYC status updated for {} to {}", kyc.getCustomerName(), status);
        return repo.save(kyc);
    }


    @Override
    public void delete(String id) {
        repo.deleteById(id);
        log.info("KYC deleted with id: {}", id);
    }

}
