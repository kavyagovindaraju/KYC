package com.bank.kyc_management.repository;

import com.bank.kyc_management.model.KYC;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface KYCRepository extends MongoRepository<KYC,String> {

}
