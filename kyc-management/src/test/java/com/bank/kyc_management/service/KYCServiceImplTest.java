package com.bank.kyc_management.service;

import com.bank.kyc_management.model.KYC;
import com.bank.kyc_management.repository.KYCRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class KYCServiceImplTest {

    @Mock
    private KYCRepository repo;

    @InjectMocks
    private KYCServiceImpl service;

    @Test
    void testSave() {
        KYC kyc = new KYC();
        kyc.setCustomerName("Ravi");
        kyc.setPan("ABCDE1234F");
        kyc.setAadhaar("123456789012");
        kyc.setStatus("PENDING");

        when(repo.save(any())).thenReturn(kyc);

        KYC saved = service.save(kyc);

        assertEquals("PENDING", saved.getStatus());
    }

    @Test
    void testGetAll() {
        KYC kyc = new KYC();
        kyc.setCustomerName("Ravi");
        kyc.setPan("ABCDE1234F");
        kyc.setAadhaar("123456789012");
        kyc.setStatus("PENDING");

        when(repo.findAll()).thenReturn(List.of(kyc));

        List<KYC> list = service.getAll();

        assertEquals("******234F", list.get(0).getPan());
        assertEquals("********9012", list.get(0).getAadhaar());
    }

    @Test
    void testUpdateStatusSuccess() {
        KYC kyc = new KYC();
        kyc.setStatus("PENDING");

        when(repo.findById("1")).thenReturn(Optional.of(kyc));
        when(repo.save(any())).thenReturn(kyc);

        KYC updated = service.updateStatus("1", "APPROVED");

        assertEquals("APPROVED", updated.getStatus());
    }

    @Test
    void testUpdateStatusNotFound() {
        when(repo.findById("99")).thenReturn(Optional.empty());

        assertThrows(ResponseStatusException.class, () ->
                service.updateStatus("99", "APPROVED"));
    }

    @Test
    void testDelete() {
        doNothing().when(repo).deleteById("1");
        service.delete("1");
        verify(repo).deleteById("1");
    }
}
