package com.bank.kyc_management.service;

import com.bank.kyc_management.model.KYC;

import java.util.List;

public interface KYCService {
    KYC save(KYC kyc);
    List<KYC> getAll();
    KYC updateStatus(String id,String status);
    void delete(String id);

}
